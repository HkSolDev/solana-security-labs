use anchor_lang::prelude::*;
use anchor_spl::token::{self, spl_token, Token, Transfer};
use anchor_spl::token_interface::TokenAccount;

declare_id!("DGREZPDi4mrZadsXPg5ZjKSiv54GuiWm48WVv4kE4BPB");

#[program]
pub mod arbitrary_cpi {
    use super::*;

    pub fn transfer_tokens_insecure(
        ctx: Context<TransferInsecure>, 
        amount: u64,
    ) -> Result<()> {
        msg!("⚠️ INSECURE CPI: Invoking unverified program: {}", 
            ctx.accounts.token_program.key());
        
        let ix = spl_token::instruction::transfer(
            ctx.accounts.token_program.key,
            ctx.accounts.source.key,
            ctx.accounts.destination.key,
            ctx.accounts.authority.key,
            &[],
            amount,
        )?;
        
        anchor_lang::solana_program::program::invoke(
            &ix,
            &[
                ctx.accounts.source.to_account_info(),
                ctx.accounts.destination.to_account_info(),
                ctx.accounts.authority.to_account_info(),
            ],
        )?;
        
        msg!("⚠️ CPI completed - but was it to the real Token program?");
        
        Ok(())
    }

    pub fn transfer_tokens_secure_manual(
        ctx: Context<TransferSecureManual>,
        amount: u64,
    ) -> Result<()> {
        if ctx.accounts.token_program.key() != spl_token::ID {
            msg!("❌ Invalid program! Expected: {}, Got: {}", 
                spl_token::ID, ctx.accounts.token_program.key());
            return Err(CpiError::InvalidProgram.into());
        }
        
        msg!("✅ Manual check passed: Invoking verified Token program");
        
        let ix = spl_token::instruction::transfer(
            ctx.accounts.token_program.key,
            ctx.accounts.source.key,
            ctx.accounts.destination.key,
            ctx.accounts.authority.key,
            &[],
            amount,
        )?;
        
        anchor_lang::solana_program::program::invoke(
            &ix,
            &[
                ctx.accounts.source.to_account_info(),
                ctx.accounts.destination.to_account_info(),
                ctx.accounts.authority.to_account_info(),
            ],
        )?;
        
        Ok(())
    }

    pub fn transfer_tokens_secure_anchor(
        ctx: Context<TransferSecureAnchor>,
        amount: u64,
    ) -> Result<()> {
        msg!("✅✅ SECURE: Using verified Token program for transfer");
        
        let cpi_accounts = Transfer {
            from: ctx.accounts.source.to_account_info(),
            to: ctx.accounts.destination.to_account_info(),
            authority: ctx.accounts.authority.to_account_info(),
        };
        
        let cpi_ctx = CpiContext::new(
            ctx.accounts.token_program.to_account_info(),
            cpi_accounts,
        );
        
        token::transfer(cpi_ctx, amount)?;
        
        msg!("✅✅ Secure transfer of {} tokens completed", amount);
        
        Ok(())
    }
}

#[derive(Accounts)]
pub struct TransferInsecure<'info> {
    #[account(mut)]
    /// CHECK: This is intentionally insecure
    pub source: AccountInfo<'info>,
    
    #[account(mut)]
    /// CHECK: This is intentionally insecure  
    pub destination: AccountInfo<'info>,
    
    pub authority: Signer<'info>,
    
    /// CHECK: Intentionally insecure - accepts any program
    pub token_program: AccountInfo<'info>,
}

#[derive(Accounts)]
pub struct TransferSecureManual<'info> {
    #[account(mut)]
    /// CHECK: We verify in instruction logic
    pub source: AccountInfo<'info>,
    
    #[account(mut)]
    /// CHECK: We verify in instruction logic
    pub destination: AccountInfo<'info>,
    
    pub authority: Signer<'info>,
    
    /// CHECK: We manually verify this is spl_token::ID
    pub token_program: AccountInfo<'info>,
}

#[derive(Accounts)]
pub struct TransferSecureAnchor<'info> {
    #[account(mut)]
    pub source: InterfaceAccount<'info, TokenAccount>,
    
    #[account(mut)]
    pub destination: InterfaceAccount<'info, TokenAccount>,
    
    pub authority: Signer<'info>,
    
    pub token_program: Program<'info, Token>,
}

#[error_code]
pub enum CpiError {
    #[msg("Invalid program ID - expected SPL Token program")]
    InvalidProgram,
}
